import java.io.*;
import java.util.*;

public class Main {
    // Return {start, length} of the best run, or {-1, -1}.
    static int[] shortestRun(int n, int need, int[] a) {
        int[] have = new int[20];
        int start = -1, length = n + 1, left = 0;
        for (int right = 0; right < n; right++) {
            for (int b = 0; b < 20; b++) have[b] += a[right] >> b & 1;
            while (works(need, have)) {  // viz: check
                if (right - left + 1 < length) {
                    start = left + 1;
                    length = right - left + 1;
                }
                for (int b = 0; b < 20; b++) have[b] -= a[left] >> b & 1;
                left++;
            }
        }
        if (start < 0) return new int[] {-1, -1};
        return new int[] {start, length};
    }
    static boolean works(int need, int[] have) {
        for (int b = 0; b < 20; b++)
            if ((need >> b & 1) == 1 && have[b] < 2) return false;
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int need = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = shortestRun(n, need, a);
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
