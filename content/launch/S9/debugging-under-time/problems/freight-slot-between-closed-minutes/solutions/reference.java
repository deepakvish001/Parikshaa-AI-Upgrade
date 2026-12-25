import java.io.*;
import java.util.*;

public class Main {
    // blocks[i] = {s, e}. Return {number of starts, earliest start or -1}.
    static int[] freightStarts(int n, int t, int d, int[][] blocks) {
        Arrays.sort(blocks, (a, b) -> Integer.compare(a[0], b[0]));
        int freeAt = 1, total = 0, first = -1;
        for (int i = 0; i <= n; i++) {
            int s = i < n ? blocks[i][0] : t + 1;
            int e = i < n ? blocks[i][1] : t + 1;
            int gap = s - freeAt;
            if (gap >= d) {  // viz: look
                total += gap - d + 1;
                if (first == -1) first = freeAt;
            }
            freeAt = Math.max(freeAt, e + 1);
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), t = in.nextInt(), d = in.nextInt();
        int[][] blocks = new int[n][2];
        for (int i = 0; i < n; i++) {
            blocks[i][0] = in.nextInt();
            blocks[i][1] = in.nextInt();
        }
        int[] answer = freightStarts(n, t, d, blocks);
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
