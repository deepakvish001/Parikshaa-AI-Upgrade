import java.io.*;
import java.util.*;

public class Main {
    static int[] quietSecond(int n, int T, int[] l, int[] r) {
        int[] starts = l.clone();
        int[] ends = r.clone();
        Arrays.sort(starts);
        Arrays.sort(ends);
        int best = n + 1, when = 0, begun = 0, done = 0;
        for (int i = -1; i < n; i++) {
            int second = i < 0 ? 1 : ends[i] + 1;
            if (second > T) break;
            while (begun < n && starts[begun] <= second) begun++;
            while (done < n && ends[done] < second) done++;
            if (begun - done < best) {  // viz: check
                best = begun - done;
                when = second;
            }
        }
        return new int[] {when, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int T = in.nextInt();
        int[] l = new int[n];
        int[] r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        int[] answer = quietSecond(n, T, l, r);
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
