import java.io.*;
import java.util.*;

public class Main {
    // Patient i is awake from l[i] to r[i]; rounds are at x, x+P, ... Return {met, count of x}.
    static int[] bestOffset(int n, int P, int[] l, int[] r) {
        int[] up = new int[2 * n];
        int[] down = new int[2 * n];
        int size = 0, always = 0;
        for (int i = 0; i < n; i++) {
            if (r[i] - l[i] + 1 >= P) {
                always++;
                continue;
            }
            int a = l[i] % P, b = r[i] % P;
            if (a <= b) {
                up[size] = a;
                down[size++] = b + 1;
            } else {
                up[size] = 0;
                down[size++] = b + 1;
                up[size] = a;
                down[size++] = P;
            }
        }
        Arrays.sort(up, 0, size);
        Arrays.sort(down, 0, size);
        int best = -1, ways = 0;
        int cur = always, last = 0, i = 0, j = 0;
        while (i < size || j < size || last < P) {
            int at = P, change = 0;
            if (j < size && (i >= size || down[j] <= up[i])) {
                at = down[j++];
                change = -1;
            } else if (i < size) {
                at = up[i++];
                change = 1;
            }
            if (at > last) {
                if (cur > best) {
                    best = cur;
                    ways = at - last;
                } else if (cur == best) {
                    ways += at - last;
                }
                last = at;
            }
            cur += change;  // viz: end
        }
        return new int[] {best, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int P = in.nextInt();
        int[] l = new int[n];
        int[] r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        int[] answer = bestOffset(n, P, l, r);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
